const inputElement = document.getElementById('title')
const createBtn = document.getElementById('create')
const listElement = document.getElementById('list')

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

createBtn.addEventListener('click', () => {
  if (inputElement.value.length === 0) {
    return
  }

  const newNote = {
    title: inputElement.value,
    completed: false,
  }
  notes.push(newNote)
  saveNotes()
  render()
  inputElement.value = ''
})

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

listElement.addEventListener('click', (event) => {
  if (event.target.dataset.index !== undefined) {
    const index = Number(event.target.dataset.index)
    const type = event.target.dataset.type

    if (type === 'toggle') {
      notes[index].completed = !notes[index].completed
    } else if (type === 'remove') {
      notes.splice(index, 1)
    }

    saveNotes()
    render()
  }
})

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

const getNoteTemplate = (note, index) => {
  return `
       <li
          class="list-group-item d-flex justify-content-between align-items-center"
         >
          <span class="${
            note.completed ? 'text-decoration-line-through' : ''
          }">${note.title}</span>
          <span>
            <span
                class="btn btn-small btn-${
                  note.completed ? 'warning' : 'success'
                }"
                data-index="${index}"
                data-type="toggle"
              >
                &check;
            </span>
            <span
                class="btn btn-small btn-danger"
                data-index="${index}"
                data-type="remove"
              >
                &times;
            </span>
          </span>
        </li>
  `
}

//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~//

let notes = []

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ //

const STORAGE_KEY = 'notes'

const saveNotes = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
}

const loadNotes = () => {
  const data = localStorage.getItem(STORAGE_KEY)
  if (data) {
    notes = JSON.parse(data)
  }
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ //

const render = () => {
  listElement.innerHTML = ''
  if (notes.length === 0) {
    listElement.textContent = 'Нет задач'
  }
  for (let i = 0; i < notes.length; i++) {
    listElement.insertAdjacentHTML('beforeend', getNoteTemplate(notes[i], i))
  }
}

loadNotes()
render()
