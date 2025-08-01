const fs = require('fs')

// fs.readFile('file.txt', 'utf8', (err, data) => {
//     console.log(err, data)
// })

// const a = fs.readFileSync('file.txt') // synchronously
// console.log(a.toString())

// fs.writeFile('file2.txt','this is a data',()=>{
//     console.log('written to the file')
// })


fs.unlinkSync('file.txt', 'utf8', (err, data) => {
    console.log(data)
})