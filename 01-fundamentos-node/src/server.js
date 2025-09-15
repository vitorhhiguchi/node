import http from 'node:http'

// Aplicações HTTP => APIs

const server = http.createServer((req, res) => {
    return res.end('Oi Vitor!')
})

server.listen(3333)
// localhost:3333