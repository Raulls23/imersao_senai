import fastify from 'fastify';

const servidor = fastify();

servidor.get('/usuarios', () => {
    return 'VASCO DA GAMA'
}) 

servidor.post('/usuarios', (request, reply) => {
    return 'VASCO'
})

servidor.listen({
    port:3000
})