const express = require('express');
const swaggerUi = require('swagger-ui-express');
const openapi=require('./openapi.json');
const app = express();
app.use(express.json());

const seed = () => [
  { id: 1, title: 'Learn Express', done: false },
  { id: 2, title: 'Build CRUD API', done: false },
  { id: 3, title: 'Push to GitHub', done: false },
];
let tasks = seed();
let nextId = 4;
const PORT = 3000;

// GET / - API info
app.get('/', (req, res) => 
  res.send({ name: 'Task API', version: '1.0', endpoints: ['/tasks'] })
);
app.get('/health',(req,res) => res.send({status: 'ok'}));
app.get('/tasks', (req, res) => {
  const { done, search } = req.query;
  let result = tasks;

  if (done !== undefined) {
    if (done !== 'true' && done !== 'false')
      return res.status(400).json({ error: 'done must be true or false' });
    result = result.filter(t => t.done === (done === 'true'));
  }
  if (search) {
    const q = String(search).toLowerCase();
    result = result.filter(t => t.title.toLowerCase().includes(q));
  }
  res.json(result);
});
app.get('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({error: `Task ${req.params.id} not found`});
  res.json(task);
});

app.get('/stats', (req, res) => {
  const done = tasks.filter(t => t.done).length;
  res.json({ total: tasks.length, done, open: tasks.length - done });
});

app.post('/reset', (req, res) => {
  tasks = seed();
  nextId = 4;
  res.json(tasks);
});

// POST /tasks - Create a new task
app.post('/tasks', (req,res) => {
  const {title} = req.body || {};
  if(typeof title !== 'string' || title.trim() === '')
    return res.status(400).json({ error: 'title is required and must be a non-empty string' });

  const task = {id: nextId++, title: title.trim(), done: false };
  tasks.push(task);
  res.status(201).json(task);
})

//PUT /tasks/:id - Update a task
app.put('/tasks/:id', (req,res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if(!task) return res.status(404).json({error: `Task ${req.params.id} not found`});
  
  const {title, done} = req.body || {};
  if(title === undefined && done === undefined)
    return res.status(400).json({error: 'Provide title and/or done'});
  if(title !== undefined && (typeof title !== 'string' || title.trim() === ''))
    return res.status(400).json({error: 'title must be a non-empty string'});
  if(done !== undefined && typeof done !== 'boolean')
    return res.status(400).json({error: 'done must be true or false'});
  
  if(title !== undefined) task.title = title.trim();
  if(done !== undefined) task.done = done;
  res.json(task);
});

// DELETE /tasks/:id - Delete a task
app.delete('/tasks/:id', (req,res) => {
  const index = tasks.findIndex(t => t.id === Number(req.params.id));
  if(index === -1) return res.status(404).json({error: `Task ${req.params.id} not found`});
  tasks.splice(index, 1);
  res.status(204).send();
});

// Swagger UI setup
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi));

app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));