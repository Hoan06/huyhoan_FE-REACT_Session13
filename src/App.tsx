
import './App.css'
import Exercises01 from './components/Exercises01'
import Exercise02 from './components/Exercise02'
import { Exercise03 } from './components/Exercise03'
import { Parent_Comp } from './components/Parent_Comp'
import Parent_ComptBai5 from './components/Parent_ComptBai5'
import ListPost from './components/ListPost'
import ThemeLanguage from './components/ThemeLanguage'
import Todolist from './components/Todolist'

function App() {

  return (
    <>
      <Exercises01></Exercises01>
      <Exercise02></Exercise02>
      <Exercise03></Exercise03>
      <Parent_Comp></Parent_Comp>
      <Parent_ComptBai5></Parent_ComptBai5>
      <ListPost></ListPost>
      <ThemeLanguage></ThemeLanguage>
      <Todolist></Todolist>
    </>
  )
}

export default App
