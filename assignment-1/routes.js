function requestHandler(req, res) {
  const url = req.url;
  const method = req.method;

  if (url === "/") {
    res.write("<html>");
    res.write("<head><title>ASSIGNMENT TEST</title></head/>");
    res.write('<body><form action="/create-user" method="POST"><input type="text" name="message"><button type="submit">Create</button></form></body>');
    res.write("</html>");

    res.end();
  }

  if (url === "/users") {
    res.write("<html>");
    res.write("<ul><li>User 1</li><li>User 2</li><li>User 3</li><li>User 4</li></ul>");
    res.write("</html>");

    res.end();
  }

  if (url === "/create-user" && method === "POST") {
    const body = [];

    req.on("data", (chunk) => {
      body.push(chunk);
    });

    return req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString();

      console.log(parsedBody);

      return res.end();
    });
  }
}

module.exports = requestHandler;
