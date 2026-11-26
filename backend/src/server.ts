import 'dotenv/config'
import { app } from './app.js'
import { environment } from './config/environment.js'

const port = environment.PORT
app.listen(port, () => console.info(`RateSphere API listening on http://localhost:${port}/api/v1`))
