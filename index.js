// 2. Import modules
const express = require('express');
const cors = require('cors');

// 3. DB connection
require('./config/connection');

// 4. Import router
const router = require('./routes/router');

// 5. Create server
const cookWithMeServer = express();

// 6. Middlewares
cookWithMeServer.use(cors());
cookWithMeServer.use(express.json());

// 7. Router
cookWithMeServer.use(router);

// 8. Port
const PORT = 3000;

// 10. Start server
cookWithMeServer.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
