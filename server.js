
import http from 'node:http'

function gcd(a, b) {
    while (b !== 0n) {
        [a, b] = [b, a % b]
    }

    return a
}

function lcm(x, y) {
    return (x / gcd(x, y)) * y
}

const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost')

    res.setHeader('Content-Type', 'text/plain; charset=utf-8')

    if (url.pathname !== '/328svb023_mail_ru') {
        res.end('NaN')
        return
    }

    const x = url.searchParams.get('x')
    const y = url.searchParams.get('y')

    if (
        x === null ||
        y === null ||
        !/^[1-9]\d*$/.test(x) ||
        !/^[1-9]\d*$/.test(y)
    ) {
        res.end('NaN')
        return
    }

    const a = BigInt(x)
    const b = BigInt(y)

    res.end(lcm(a, b).toString())
})

const PORT = process.env.PORT || 3000

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server started on port ${PORT}`)
})
