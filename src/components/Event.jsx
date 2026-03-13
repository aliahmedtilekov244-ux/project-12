import { useState } from "react";
import styles from "../Styles/Event.module.css"

const Event = () => {

  const [name, setName] = useState("")
  const [number, setNumber] = useState("")

  const handleChangeName = (e) => {
    setName(e.target.value)
  }

  const handleChangeNumber = (e) => {
    setNumber(e.target.value)
  }

  const handleClick = () => {
    alert("Маалымат чыкты")
  }

  return (
    <div className={styles.box}>

      <input
        type="text"
        placeholder="атыңды жаз"
        onChange={handleChangeName}
      />

      <input
        type="text"
        placeholder="номериңди жаз"
        onChange={handleChangeNumber}
      />

      <button onClick={handleClick}>add</button>

      <h2>{name}</h2>
      <h2>{number}</h2>

    </div>
  )
}

export default Event