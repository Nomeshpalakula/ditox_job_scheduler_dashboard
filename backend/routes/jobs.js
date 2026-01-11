// // const express = require('express');
// // const router = express.Router();
// // const pool = require('../config/db');
// // const { sendWebhook } = require('../utils/webhook');

// // // 1. POST /jobs - Create Job
// // router.post('/jobs', async (req, res) => {
// //   const { taskName, payload, priority } = req.body;

// //   if (!taskName || !payload || !['Low', 'Medium', 'High'].includes(priority)) {
// //     return res.status(400).json({ error: 'Missing or invalid required fields' });
// //   }

// //   if (typeof payload !== 'object' || payload === null) {
// //     return res.status(400).json({ error: 'Payload must be a valid JSON object' });
// //   }

// //   try {
// //     const result = await pool.query(
// //       `INSERT INTO jobs ("taskName", payload, priority, status)
// //        VALUES ($1, $2, $3, 'pending')
// //        RETURNING id, "taskName", payload, priority, status, "createdAt"`,
// //       [taskName, payload, priority]
// //     );

// //     res.status(201).json(result.rows[0]);
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: 'Failed to create job' });
// //   }
// // });

// // // 2. GET /jobs - List jobs (with filters)
// // router.get('/jobs', async (req, res) => {
// //   const { status, priority } = req.query;

// //   let query = 'SELECT * FROM jobs';
// //   const values = [];
// //   const conditions = [];

// //   if (status) {
// //     conditions.push(`status = $${values.length + 1}`);
// //     values.push(status);
// //   }
// //   if (priority) {
// //     conditions.push(`priority = $${values.length + 1}`);
// //     values.push(priority);
// //   }

// //   if (conditions.length > 0) {
// //     query += ' WHERE ' + conditions.join(' AND ');
// //   }

// //   query += ' ORDER BY "createdAt" DESC';

// //   try {
// //     const result = await pool.query(query, values);
// //     res.json(result.rows);
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: 'Failed to fetch jobs' });
// //   }
// // });

// // // 3. GET /jobs/:id - Job detail
// // router.get('/jobs/:id', async (req, res) => {
// //   const { id } = req.params;

// //   try {
// //     const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
// //     if (result.rows.length === 0) {
// //       return res.status(404).json({ error: 'Job not found' });
// //     }
// //     res.json(result.rows[0]);
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: 'Database error' });
// //   }
// // });

// // // 4. POST /run-job/:id - Simulate job run
// // router.post('/run-job/:id', async (req, res) => {
// //   const { id } = req.params;

// //   try {
// //     const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
// //     const job = result.rows[0];

// //     if (!job) return res.status(404).json({ error: 'Job not found' });
// //     if (job.status !== 'pending') {
// //       return res.status(400).json({ error: 'Only pending jobs can be run' });
// //     }

// //     // Set to running
// //     await pool.query(
// //       'UPDATE jobs SET status = $1, "updatedAt" = CURRENT_TIMESTAMP WHERE id = $2',
// //       ['running', id]
// //     );

// //     // Simulate 3 seconds processing
// //     setTimeout(async () => {
// //       try {
// //         const completedAt = new Date();

// //         await pool.query(
// //           `UPDATE jobs 
// //            SET status = $1, 
// //                "completedAt" = $2, 
// //                "updatedAt" = CURRENT_TIMESTAMP 
// //            WHERE id = $3`,
// //           ['completed', completedAt, id]
// //         );

// //         // Fetch updated job
// //         const updatedResult = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
// //         await sendWebhook(updatedResult.rows[0]);
// //       } catch (innerErr) {
// //         console.error(`Error completing job #${id}:`, innerErr);
// //       }
// //     }, 3000);

// //     res.json({ message: 'Job started', jobId: Number(id) });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ error: 'Failed to start job' });
// //   }
// // });

// // // Optional: Local webhook receiver for testing
// // router.post('/webhook-test', (req, res) => {
// //   console.log('Webhook test received:', req.body);
// //   res.status(200).json({ message: 'Webhook received OK' });
// // });

// // module.exports = router;


// // const express = require('express');
// // const router = express.Router();
// // const pool = require('../config/db');
// // const { sendWebhook } = require('../utils/webhook');

// // // 1. POST /jobs - Create Job
// // router.post('/jobs', async (req, res) => {
// //   const { taskName, payload, priority } = req.body;

// //   if (!taskName || !payload || !['Low', 'Medium', 'High'].includes(priority)) {
// //     return res.status(400).json({ error: 'Missing or invalid required fields' });
// //   }

// //   if (typeof payload !== 'object' || payload === null) {
// //     return res.status(400).json({ error: 'Payload must be a valid JSON object' });
// //   }

// //   try {
// //     const result = await pool.query(
// //       `INSERT INTO jobs (taskname, payload, priority, status)
// //        VALUES ($1, $2, $3, 'pending')
// //        RETURNING id, taskname, payload, priority, status, createdat`,
// //       [taskName, payload, priority]
// //     );

// //     res.status(201).json(result.rows[0]);
// //   } catch (err) {
// //     console.error('Error creating job:', err);
// //     res.status(500).json({ error: 'Failed to create job', details: err.message });
// //   }
// // });

// // // 2. GET /jobs - List jobs (with filters)
// // router.get('/jobs', async (req, res) => {
// //   const { status, priority } = req.query;

// //   let query = 'SELECT * FROM jobs';
// //   const values = [];
// //   const conditions = [];

// //   if (status) {
// //     conditions.push(`status = $${values.length + 1}`);
// //     values.push(status);
// //   }
// //   if (priority) {
// //     conditions.push(`priority = $${values.length + 1}`);
// //     values.push(priority);
// //   }

// //   if (conditions.length > 0) {
// //     query += ' WHERE ' + conditions.join(' AND ');
// //   }

// //   query += ' ORDER BY createdat DESC';

// //   try {
// //     const result = await pool.query(query, values);
// //     res.json(result.rows);
// //   } catch (err) {
// //     console.error('Error fetching jobs:', err);
// //     res.status(500).json({ error: 'Failed to fetch jobs' });
// //   }
// // });

// // // 3. GET /jobs/:id - Job detail
// // router.get('/jobs/:id', async (req, res) => {
// //   const { id } = req.params;

// //   try {
// //     const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
// //     if (result.rows.length === 0) {
// //       return res.status(404).json({ error: 'Job not found' });
// //     }
// //     res.json(result.rows[0]);
// //   } catch (err) {
// //     console.error('Error fetching job:', err);
// //     res.status(500).json({ error: 'Database error' });
// //   }
// // });

// // // 4. POST /run-job/:id - Simulate job run
// // router.post('/run-job/:id', async (req, res) => {
// //   const { id } = req.params;

// //   try {
// //     const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
// //     const job = result.rows[0];

// //     if (!job) return res.status(404).json({ error: 'Job not found' });
// //     if (job.status !== 'pending') {
// //       return res.status(400).json({ error: 'Only pending jobs can be run' });
// //     }

// //     // Set to running
// //     await pool.query(
// //       'UPDATE jobs SET status = $1, updatedat = CURRENT_TIMESTAMP WHERE id = $2',
// //       ['running', id]
// //     );

// //     // Simulate 3 seconds processing
// //     setTimeout(async () => {
// //       try {
// //         const completedAt = new Date();

// //         await pool.query(
// //           `UPDATE jobs 
// //            SET status = $1, 
// //                completedat = $2, 
// //                updatedat = CURRENT_TIMESTAMP 
// //            WHERE id = $3`,
// //           ['completed', completedAt, id]
// //         );

// //         // Fetch updated job
// //         const updatedResult = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
// //         await sendWebhook(updatedResult.rows[0]);
// //       } catch (innerErr) {
// //         console.error(`Error completing job #${id}:`, innerErr);
// //       }
// //     }, 3000);

// //     res.json({ message: 'Job started', jobId: Number(id) });
// //   } catch (err) {
// //     console.error('Error starting job:', err);
// //     res.status(500).json({ error: 'Failed to start job' });
// //   }
// // });

// // // Optional: Local webhook receiver for testing
// // router.post('/webhook-test', (req, res) => {
// //   console.log('Webhook test received:', req.body);
// //   res.status(200).json({ message: 'Webhook received OK' });
// // });

// // module.exports = router;


// const express = require('express');
// const router = express.Router();
// const pool = require('../config/db');
// const { sendWebhook } = require('../utils/webhook');

// // 1. POST /jobs - Create Job
// router.post('/jobs', async (req, res) => {
//   const { taskName, payload, priority } = req.body;

//   if (!taskName || !payload || !['Low', 'Medium', 'High'].includes(priority)) {
//     return res.status(400).json({ error: 'Missing or invalid required fields' });
//   }

//   if (typeof payload !== 'object' || payload === null) {
//     return res.status(400).json({ error: 'Payload must be a valid JSON object' });
//   }

//   try {
//     const result = await pool.query(
//       `INSERT INTO jobs (taskname, payload, priority, status)
//        VALUES ($1, $2, $3, 'pending')
//        RETURNING id, taskname AS "taskName", payload, priority, status, createdat AS "createdAt"`,
//       [taskName, payload, priority]
//     );

//     res.status(201).json(result.rows[0]);
//   } catch (err) {
//     console.error('Error creating job:', err);
//     res.status(500).json({ error: 'Failed to create job', details: err.message });
//   }
// });

// // 2. GET /jobs - List jobs (with filters) - return camelCase
// router.get('/jobs', async (req, res) => {
//   const { status, priority } = req.query;

//   let query = 'SELECT * FROM jobs';
//   const values = [];
//   const conditions = [];

//   if (status) {
//     conditions.push(`status = $${values.length + 1}`);
//     values.push(status);
//   }
//   if (priority) {
//     conditions.push(`priority = $${values.length + 1}`);
//     values.push(priority);
//   }

//   if (conditions.length > 0) {
//     query += ' WHERE ' + conditions.join(' AND ');
//   }

//   query += ' ORDER BY createdat DESC';

//   try {
//     const result = await pool.query(query, values);

//     // Map to camelCase for frontend compatibility
//     const formatted = result.rows.map(job => ({
//       id: job.id,
//       taskName: job.taskname,
//       payload: job.payload,
//       priority: job.priority,
//       status: job.status,
//       createdAt: job.createdat,
//       updatedAt: job.updatedat,
//       completedAt: job.completedat
//     }));

//     res.json(formatted);
//   } catch (err) {
//     console.error('Error fetching jobs:', err);
//     res.status(500).json({ error: 'Failed to fetch jobs' });
//   }
// });

// // 3. GET /jobs/:id - Job detail - camelCase response
// router.get('/jobs/:id', async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Job not found' });
//     }

//     const job = result.rows[0];
//     const formatted = {
//       id: job.id,
//       taskName: job.taskname,
//       payload: job.payload,
//       priority: job.priority,
//       status: job.status,
//       createdAt: job.createdat,
//       updatedAt: job.updatedat,
//       completedAt: job.completedat
//     };

//     res.json(formatted);
//   } catch (err) {
//     console.error('Error fetching job:', err);
//     res.status(500).json({ error: 'Database error' });
//   }
// });

// // 4. POST /run-job/:id - Simulate job run + webhook
// router.post('/run-job/:id', async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
//     const job = result.rows[0];

//     if (!job) return res.status(404).json({ error: 'Job not found' });
//     if (job.status !== 'pending') {
//       return res.status(400).json({ error: 'Only pending jobs can be run' });
//     }

//     // Set to running
//     await pool.query(
//       'UPDATE jobs SET status = $1, updatedat = CURRENT_TIMESTAMP WHERE id = $2',
//       ['running', id]
//     );

//     // Simulate 3 seconds processing
//     setTimeout(async () => {
//       try {
//         const completedAt = new Date();

//         await pool.query(
//           `UPDATE jobs 
//            SET status = $1, 
//                completedat = $2, 
//                updatedat = CURRENT_TIMESTAMP 
//            WHERE id = $3`,
//           ['completed', completedAt, id]
//         );

//         // Fetch updated job (dynamic values)
//         const updatedResult = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
//         const updatedJob = updatedResult.rows[0];

//         // Send webhook with dynamic payload
//         await sendWebhook(updatedJob);

//       } catch (innerErr) {
//         console.error(`Error completing job #${id}:`, innerErr);
//       }
//     }, 3000);

//     res.json({ message: 'Job started', jobId: Number(id) });
//   } catch (err) {
//     console.error('Error starting job:', err);
//     res.status(500).json({ error: 'Failed to start job' });
//   }
// });

// // Optional: Local webhook test
// router.post('/webhook-test', (req, res) => {
//   console.log('Webhook test received:', req.body);
//   res.status(200).json({ message: 'Webhook received OK' });
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { sendWebhook } = require('../utils/webhook');

// 1. POST /jobs - Create Job
router.post('/jobs', async (req, res) => {
  const { taskName, payload, priority } = req.body;

  if (!taskName || !payload || !['Low', 'Medium', 'High'].includes(priority)) {
    return res.status(400).json({ error: 'Missing or invalid required fields' });
  }

  if (typeof payload !== 'object' || payload === null) {
    return res.status(400).json({ error: 'Payload must be a valid JSON object' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO jobs (taskname, payload, priority, status)
       VALUES ($1, $2, $3, 'pending')
       RETURNING id, taskname AS "taskName", payload, priority, status, createdat AS "createdAt"`,
      [taskName, payload, priority]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating job:', err);
    res.status(500).json({ error: 'Failed to create job' });
  }
});

// 2. GET /jobs - List jobs (with filters) - return camelCase
router.get('/jobs', async (req, res) => {
  const { status, priority } = req.query;

  let query = 'SELECT * FROM jobs';
  const values = [];
  const conditions = [];

  if (status) {
    conditions.push(`status = $${values.length + 1}`);
    values.push(status);
  }
  if (priority) {
    conditions.push(`priority = $${values.length + 1}`);
    values.push(priority);
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ');
  }

  query += ' ORDER BY createdat ASC';  // Oldest first (1,2,3...)

  try {
    const result = await pool.query(query, values);

    // Format response with camelCase keys for frontend
    const formattedJobs = result.rows.map(job => ({
      id: job.id,
      taskName: job.taskname,
      payload: job.payload,
      priority: job.priority,
      status: job.status,
      createdAt: job.createdat,
      updatedAt: job.updatedat,
      completedAt: job.completedat
    }));

    res.json(formattedJobs);
  } catch (err) {
    console.error('Error fetching jobs:', err);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// 3. GET /jobs/:id - Job detail - camelCase response
router.get('/jobs/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }

    const job = result.rows[0];
    const formattedJob = {
      id: job.id,
      taskName: job.taskname,
      payload: job.payload,
      priority: job.priority,
      status: job.status,
      createdAt: job.createdat,
      updatedAt: job.updatedat,
      completedAt: job.completedat
    };

    res.json(formattedJob);
  } catch (err) {
    console.error('Error fetching job:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// 4. POST /run-job/:id - Simulate job run + trigger webhook
router.post('/run-job/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
    const job = result.rows[0];

    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (job.status !== 'pending') {
      return res.status(400).json({ error: 'Only pending jobs can be run' });
    }

    // Update to running
    await pool.query(
      'UPDATE jobs SET status = $1, updatedat = CURRENT_TIMESTAMP WHERE id = $2',
      ['running', id]
    );

    // Simulate 3 seconds processing
    setTimeout(async () => {
      try {
        const completedAt = new Date();

        await pool.query(
          `UPDATE jobs 
           SET status = $1, 
               completedat = $2, 
               updatedat = CURRENT_TIMESTAMP 
           WHERE id = $3`,
          ['completed', completedAt, id]
        );

        // Fetch updated job with all dynamic values
        const updatedResult = await pool.query('SELECT * FROM jobs WHERE id = $1', [id]);
        const updatedJob = updatedResult.rows[0];

        // Trigger webhook with exact required payload
        await sendWebhook(updatedJob);
      } catch (innerErr) {
        console.error(`Error completing job #${id}:`, innerErr);
      }
    }, 3000);

    res.json({ message: 'Job started', jobId: Number(id) });
  } catch (err) {
    console.error('Error starting job:', err);
    res.status(500).json({ error: 'Failed to start job' });
  }
});

// Optional: Local webhook receiver for testing
router.post('/webhook-test', (req, res) => {
  console.log('Webhook test received:', req.body);
  res.status(200).json({ message: 'Webhook received OK' });
});

module.exports = router;