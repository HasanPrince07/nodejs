// const http = require('http')
// const fs = require('fs')

// const port = process.env.port || 3000

// const server = http.createServer((req, res) => {
//     res.statusCode = 200
//     res.setHeader('Content-Type', 'text/html')
//     if (req.url == '/') {
//         res.end('<h1> This is code </h1>')
//     } else if (req.url == '/about') {
//         res.end('<h1> This is about code </h1>')
//     } else if (req.url == '/hello') {
//         const data = fs.readFileSync('test.html')
//         res.end(data.toString())
//     }
//     else {
//         res.statusCode = 404
//         res.end('<h1> not found </h1>')
//     }
// })

// server.listen(port)

const http = require('http')

const myServer = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end('home page')
    } else if (req.url === '/about') {
        res.end('about page')
    } else {
        res.end('404')
    }
})

myServer.listen(8000, () => { console.log('server is running') })