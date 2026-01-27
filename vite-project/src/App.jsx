import './App.css'
import { StickerFn } from "./Components/StickerList";
import StickerData from "./Components/stickers.json";

function App() {
  return (
    <>
      <StickerFn data={StickerData}/>
    </>
  )
}

export default App
