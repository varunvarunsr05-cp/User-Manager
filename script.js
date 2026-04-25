import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// 🔑 Replace with your real values
const supabase = createClient(
  "https://dckdaffdircbhypytger.supabase.co",
  "sb_publishable_Bv4hsBvTnfE3cZj7BeLHQg_7eeKvXeC"
)


// ➕ Add user
async function addUser() {
  const name = document.getElementById('name').value
  const email = document.getElementById('email').value

  if (!name || !email) {
    alert("Please fill all fields")
    return
  }

  const { error } = await supabase
    .from('users')
    .insert([{ name, email }])

  if (error) {
    console.log(error)
    alert("Error adding user")
  } else {
    alert("User added successfully ✅")
    document.getElementById('name').value = ''
    document.getElementById('email').value = ''
    loadUsers()
  }
}

// 📥 Fetch users
async function loadUsers() {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .order('id', { ascending: false })

  const list = document.getElementById('userList')
  list.innerHTML = ''

  if (error) {
    console.log(error)
    return
  }

  data.forEach(user => {
    if (hiddenUsers.includes(user.id)) return

    const li = document.createElement('li')
    li.innerHTML = `
      ${user.name} - ${user.email}
      <button onclick="deleteUser(${user.id})">❌</button>
    `
    list.appendChild(li)
  })
}

// 🔁 Load on start
loadUsers()

// 🌐 Make function global
window.addUser = addUser
window.deleteUser = deleteUser