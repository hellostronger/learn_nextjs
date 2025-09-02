import { Queue, Worker } from 'bullmq';

// Create a new connection in every instance
const myQueue = new Queue('myqueue', {
  connection: {
    host: '112.74.101.138',
    port: 6379,
    password:'mmdsl083'
  },
});

const myWorker = new Worker('myqueue', async job => {}, {
  connection: {
    host: '112.74.101.138',
    port: 6379,
    password:'mmdsl083'
  },
});

async function addJobs() {
  await myQueue.add('myJobName', { foo: 'bar' });
  await myQueue.add('myJobName', { qux: 'baz' });
  console.log('Jobs added successfully!');
}

addJobs().catch(console.error);