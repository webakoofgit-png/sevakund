const paymentQuery = `SELECT p.gateway_payment_id AS reference, d.name AS name,
  IF(p.subscription_id IS NULL, 'One-time', 'Monthly') AS type, p.status,
  p.amount_paise AS amountPaise, p.gateway_occurred_at AS recordDate
  FROM donation_payments p JOIN donation_donors d ON d.id = p.donor_id
  WHERE p.verified_at IS NOT NULL`;

const subscriptionQuery = `SELECT s.gateway_subscription_id AS reference, d.name AS name,
  'Monthly' AS type, s.status, s.amount_paise AS amountPaise, s.next_billing_at AS recordDate
  FROM donation_subscriptions s JOIN donation_donors d ON d.id = s.donor_id WHERE 1=1`;

const donorQuery = `SELECT CAST(d.id AS CHAR) AS reference, d.name AS name,
  d.email AS type, NULL AS status, NULL AS amountPaise, d.created_at AS recordDate
  FROM donation_donors d WHERE 1=1`;

const queries = new Map([
  ["all", paymentQuery],
  ["one-time", paymentQuery + " AND p.subscription_id IS NULL"],
  ["monthly", paymentQuery + " AND p.subscription_id IS NOT NULL"],
  ["failed", paymentQuery + " AND p.status='failed'"],
  ["active-subscriptions", subscriptionQuery + " AND s.status='active'"],
  ["cancelled-subscriptions", subscriptionQuery + " AND s.status='cancelled'"],
  ["upcoming", subscriptionQuery + " AND s.status='active' AND s.next_billing_at>=UTC_TIMESTAMP()"],
  ["donors", donorQuery],
  [
    "monthly-donors",
    donorQuery + " AND EXISTS (SELECT 1 FROM donation_subscriptions s WHERE s.donor_id=d.id)",
  ],
  [
    "receipts",
    `SELECT r.receipt_number AS reference, d.name AS name,
    IF(p.subscription_id IS NULL, 'One-time', 'Monthly') AS type, p.status,
    p.amount_paise AS amountPaise, r.issued_at AS recordDate
    FROM donation_receipts r JOIN donation_payments p ON p.id=r.payment_id
    JOIN donation_donors d ON d.id=p.donor_id WHERE p.verified_at IS NOT NULL`,
  ],
]);

export async function donationRecords(pool, view, params) {
  const base = queries.get(view);
  if (!base) return null;
  const search = (params.get("q") ?? "").trim().slice(0, 100);
  const page = Number(params.get("page") ?? "1");
  if (!Number.isSafeInteger(page) || page < 1 || page > 100000) throw new TypeError();
  const conditions = [];
  const values = [];
  if (search) {
    const match = "%" + search + "%";
    conditions.push("(reference LIKE ? OR name LIKE ? OR type LIKE ?)");
    values.push(match, match, match);
  }
  for (const [key, predicate] of [
    ["from", "recordDate >= ?"],
    ["to", "recordDate < DATE_ADD(?, INTERVAL 1 DAY)"],
  ]) {
    const value = params.get(key);
    if (!value) continue;
    const date = new Date(value);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      !Number.isFinite(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    )
      throw new TypeError();
    conditions.push(predicate);
    values.push(value);
  }
  const source = `FROM (${base}) AS records${conditions.length ? " WHERE " + conditions.join(" AND ") : ""}`;
  const order = view === "upcoming" ? "ASC" : "DESC";
  const donors = view === "donors" || view === "monthly-donors";
  const limit = view === "donors" && params.get("recent") === "1" ? 5 : 50;
  const donorCount = donors
    ? (await pool.execute("SELECT COUNT(*) AS total " + source, values))[0][0].total
    : undefined;
  const [rows] = await pool.execute(
    `SELECT reference, name, type, status, amountPaise, DATE_FORMAT(recordDate, '${donors ? "%Y-%m-%d %H:%i" : "%Y-%m-%d"}') AS recordDate
     ${source} ORDER BY records.recordDate ${order}, ${donors ? "CAST(reference AS UNSIGNED) DESC" : "reference"} LIMIT ${limit + 1} OFFSET ?`,
    [...values, (page - 1) * limit],
  );
  return { records: rows.slice(0, limit), hasMore: rows.length > limit, donorCount };
}
