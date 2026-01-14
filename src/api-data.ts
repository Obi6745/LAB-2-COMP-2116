import * as http from 'http';
import axios from 'axios';

const server = http.createServer(async (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  
  const apiData = await axios.get('https://jsonplaceholder.typicode.com/todos/1');
  
  res.write('<h2>Sample API Data</h2>');
  res.write(JSON.stringify(apiData.data));
  res.end();
});

server.listen(4000, () => {
  console.log('Server running on port 4000');
});
