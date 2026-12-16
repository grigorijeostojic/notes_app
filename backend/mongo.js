const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://mongoose:${password}@cluster0.jovksec.mongodb.net/noteApp`

mongoose.set('strictQuery',false)

mongoose.connect(url, { family: 4 })

const noteSchema = new mongoose.Schema({
  content: String,
  important: Boolean,
})

const Note = mongoose.model('Note', noteSchema)

const note1 = new Note({
  content: 'HTML is easy',
  important: true,
})

const note2 = new Note({
  content: 'CSS is Hard',
  important: true,
})

const note3 = new Note({
  content: 'Mongoose makes it easy!',
  important: true,
})

Promise.all([note1.save(), note2.save(), note3.save()])
  .then(() => {
    console.log('All notes saved!')
    mongoose.connection.close()
  })
  .catch((err) => {
    console.error(err)
    mongoose.connection.close()
  })