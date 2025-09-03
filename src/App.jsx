import { useState, useEffect, useCallback } from "react";
import { addSlot, removeSlot, fetchSlotes } from "./components/store";
import { useDispatch, useSelector } from "react-redux";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const dispatch = useDispatch();
  const { list, progress, error } = useSelector((state) => state.slots);

  const [vehicle, setVehicle] = useState("");
  const [vnumber, setVnumber] = useState("");

  useEffect(() => {
    dispatch(fetchSlotes());
  }, [dispatch]);

  const handleAddVehicle = useCallback(() => {
    if (vehicle && vnumber) {
      dispatch(
        addSlot({
          id: Date.now(),
          vehicle,
          vnumber,
        })
      );
      setVehicle("");
      setVnumber("");
    }
  }, [vehicle, vnumber, dispatch]);

  return (
    <>
      <div>
        <h1>Smart Parking System</h1>

        <div className="form-container">
          <input
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            placeholder="Enter Vehicle Type"
          />
          <input
            value={vnumber}
            onChange={(e) => setVnumber(e.target.value)}
            placeholder="Enter Vehicle Number"
          />
          <button onClick={handleAddVehicle}>Add Vehicle</button>
        </div>

        <div style={{ textAlign: "center" }}>
          {progress === "Loading" && <p>Loading Slots...</p>}
          {progress === "Failed" && <p>Failed Error : {error}</p>}
          {progress === "Successfull" && (
            <table>
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>Number</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {list.map((slot) => (
                  <tr key={slot.id}>
                    <td>{slot.vehicle}</td>
                    <td>{slot.vnumber}</td>
                    <td>
                      <button onClick={() => dispatch(removeSlot(slot.id))}>
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
