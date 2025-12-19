import express from 'express';
import axios from 'axios';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post('/api/chat/completions', async (req, res) => {
  try {
    const response = await axios.post(
      'http://localhost:4000/openai/v1/chat/completions',
      req.body,
      {
        headers: req.headers,
        responseType: 'stream',
      }
    );
    res.set(response.headers);
    response.data.pipe(res);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).send(error.response.data);
    } else {
      res.status(500).send({ error: error.message });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server running at http://localhost:${PORT}`);
});