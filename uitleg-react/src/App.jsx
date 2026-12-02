import './App.css'
import BookList from '../../opdracht-01-books/src/components/BookList'
import Header from '../../opdracht-01-books/src/components/Header'
import Layout from '../../opdracht-01-books/src/components/Layout'

function App() {

  return (
    <Layout>
      <Header />
      <h1>Opdracht 1 - Books</h1>
      <BookList />
    </Layout>
  )
}

export default App