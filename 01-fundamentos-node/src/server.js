import http from 'node:http'

// Aplicações HTTP => APIs

const users = []

const server = http.createServer((req, res) => {
    const { method, url } = req

    if (method === 'GET' && url === '/users') {
        return res
            .setHeader('Content-type', 'application/json')
            .end(JSON.stringify(users))
    }

    if (method === 'POST' && url === '/users') {
        users.push({
            id: 1,
            name: 'Vitor',
            email: 'vitor@email.com'
        })
        
        return res.end('Criação de usuário')
    }

    return res.end('Oi Vitor!')
})

server.listen(3333)
// localhost:3333