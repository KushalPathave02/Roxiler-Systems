import 'dotenv/config'
import { app } from './app.js'
import { environment } from './config/environment.js'

const port = environment.PORT
app.listen(port, '0.0.0.0', () => console.info(`RateSphere API listening on port ${port}/api/v1`))
