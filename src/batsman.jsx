import { useState } from "react"

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [sixs, setSixs] = useState(0);
  const [fours, setFours] = useState(0);
  const [single, setSingle] = useState(0);

  const handleSingle = () => {
    const updateRuns = runs + 1;
    const updateSingle = single + 1;
    setSingle(updateSingle);
    setRuns(updateRuns);
  }

  const handleSix = () => {
    const updateRuns = runs + 6;
    const updateSixs = sixs + 1;
    setSixs(updateSixs);
    setRuns(updateRuns);
  }

  function handleFour(){
    const updateRuns = runs + 4;
    const updateFours = fours + 1;
    setFours(updateFours);
    setRuns(updateRuns);
  }

  return (
    <div>
      <h3>Players: Bangla Batsmant</h3>
      <p><small>Single:</small> {single}</p>
      <p><small>Sixs:</small> {sixs}</p>
      <p><small>Fours:</small> {fours}</p>
      {
        runs > 50 && <p>You Score: 50</p>
      }
      <h1>Score: {runs}</h1>
      <button onClick={handleSingle}>Single</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  )
}