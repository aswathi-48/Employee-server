

// import LeaveRequest from "../models/LeaveRequest.js";

// /** Flatten a populated LeaveRequest to a simple shape for the frontend */
// function mapRow(r) {
//   return {
//     id: r._id,
//     user: String(r.user?._id || r.user),
//     name: r.user?.name || "",
//     employee_code: r.user?.employee_code || "",
//     type: r.type,
//     start_date: r.start_date,
//     end_date: r.end_date,
//     reason: r.reason || "",
//     status: r.status,
//     created_at: r.createdAt,
//   };
// }

// export async function createLeave(req, res) {
//   const { type, start_date, end_date, reason = "" } = req.body;
//   if (!type || !start_date || !end_date) {
//     return res.status(400).json({ error: "type, start_date, end_date are required" });
//   }

//   const created = await LeaveRequest.create({
//     user: req.user.id,
//     type,
//     start_date,
//     end_date,
//     reason,
//   });

//   // populate so we can immediately return name + employee_code
//   const populated = await LeaveRequest.findById(created._id)
//     .populate("user", "name employee_code");

//   return res.json({ ok: true, leave: mapRow(populated) });
// }

// export async function listLeave(req, res) {
//   // Employees: only their own
//   if (req.user.role === "employee") {
//     const rows = await LeaveRequest.find({ user: req.user.id })
//       .populate("user", "name employee_code")
//       .sort({ _id: -1 });
//     return res.json(rows.map(mapRow));
//   }

//   // Admin/Manager: all, optional filter by user_id
//   const { user_id } = req.query;
//   const query = user_id ? { user: user_id } : {};
//   const rows = await LeaveRequest.find(query)
//     .populate("user", "name employee_code")
//     .sort({ _id: -1 });
//   return res.json(rows.map(mapRow));
// }

// export async function decideLeave(req, res) {
//   const { id, action } = req.params;
//   if (!["approve", "reject"].includes(action)) {
//     return res.status(400).json({ error: "bad action" });
//   }
//   const status = action === "approve" ? "approved" : "rejected";

//   await LeaveRequest.findByIdAndUpdate(id, { status });

//   const updated = await LeaveRequest.findById(id)
//     .populate("user", "name employee_code");

//   if (!updated) return res.status(404).json({ error: "not found" });

//   return res.json({ ok: true, leave: mapRow(updated) });
// }


import LeaveRequest from "../models/LeaveRequest.js";

/** Normalize a leave row for the frontend */
function mapRow(r) {
  return {
    id: r._id,
    user: String(r.user?._id || r.user),
    name: r.user?.name || "",
    employee_code: r.user?.employee_code || "",
    type: r.type,
    start_date: r.start_date,
    end_date: r.end_date,
    reason: r.reason || "",
    status: r.status,               // "pending" | "approved" | "rejected"
    created_at: r.createdAt,
  };
}

const allowedStatuses = new Set(["pending", "approved", "rejected"]);

export async function createLeave(req, res) {
  const { type, start_date, end_date, reason = "" } = req.body;
  if (!type || !start_date || !end_date) {
    return res.status(400).json({ error: "type, start_date, end_date are required" });
  }

  const created = await LeaveRequest.create({
    user: req.user.id,
    type,
    start_date,
    end_date,
    reason,
    // status defaults to "pending" via schema
  });

  const populated = await LeaveRequest.findById(created._id)
    .populate("user", "name employee_code");

  return res.json({ ok: true, leave: mapRow(populated) });
}

export async function listLeave(req, res) {
  // Employees: always their own (ignore filters from client)
  if (req.user.role === "employee") {
    const rows = await LeaveRequest.find({ user: req.user.id })
      .populate("user", "name employee_code")
      .sort({ _id: -1 });
    return res.json(rows.map(mapRow));
  }

  // Admin/Manager: support ?user_id= and ?status=
  const { user_id, status } = req.query;
  const query = {};

  if (user_id) query.user = user_id;
  if (status && allowedStatuses.has(String(status).toLowerCase())) {
    query.status = String(status).toLowerCase();
  }

  const rows = await LeaveRequest.find(query)
    .populate("user", "name employee_code")
    .sort({ _id: -1 });

  return res.json(rows.map(mapRow));
}

export async function decideLeave(req, res) {
  const { id, action } = req.params;
  if (!["approve", "reject"].includes(action)) {
    return res.status(400).json({ error: "bad action" });
  }
  const status = action === "approve" ? "approved" : "rejected";

  await LeaveRequest.findByIdAndUpdate(id, { status });

  const updated = await LeaveRequest.findById(id)
    .populate("user", "name employee_code");

  if (!updated) return res.status(404).json({ error: "not found" });

  return res.json({ ok: true, leave: mapRow(updated) });
}
