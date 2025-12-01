
import express from 'express';
import jsonServer from 'json-server';
import auth from 'json-server-auth';
import cors from 'cors';

const server = express();
server.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
server.use((req,res,next)=>{
    res.header('Access-Control-Allow-Origin','*');
    res.header('Access-Control-Allow-Header','Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE');
    next();
})
const router = jsonServer.router('./data/db.json');
// server.use('/api',router);
server.db = router.db;

const middleWares = jsonServer.defaults();
const rules = auth.rewriter({
    products: 444,
    featured_products: 444,
    orders: 660,
    users: 600
})

server.use(rules)
server.use(auth)
server.use(middleWares)
// server.use(router)
server.use('/api',router);


const PORT = 8000;
server.listen(PORT, () => {
  console.log(`Mock server running at http://localhost:${PORT}`);
});
