import { useState ,useEffect } from "react";

const App = () => {

  

  const [tasks, setTask] = useState([]);

useEffect(()=>{
    let savedTasks = localStorage.getItem("tasks")

    if (savedTasks){
      setTask(JSON.parse(savedTasks))
    }

  },[])


useEffect( ()=> {
localStorage.setItem("tasks" , JSON.stringify(tasks))
},[tasks])





  const [inputValue, setInputValue] = useState("");
  const [done,setDone] = useState([])

  const addTask = () => {
    setTask([...tasks, inputValue]);
    setInputValue ("")
  };

  const removeTask = (indextoRemove)=>{
    setTask(tasks.filter((_,idx)=>idx!==indextoRemove))
  }

  const toggleFunction =(idx)=>
  {
    if (done.includes(idx))
    {
      setDone(done.filter((i)=>{
        return (i !== idx)
      }))
    }
    else
    {
      setDone([...done, idx])
    }

  }

  return (
    <>
      <h1 className="text-center m-5 text-5xl font-bold">
        Advanced Todo App
      </h1>

      {/* Input Section */}
      <div className="flex justify-center items-center gap-3">
        <input value={inputValue}
          className="p-3 w-96 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter the task you want to add"
          type="text"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
          onClick={addTask}
        >
          Add Task
        </button>
      </div>

      {/* Tasks List */}
      <div className="mt-6 flex flex-col items-center">
        {tasks.map((task, idx) => {
          return (
            <ul key={idx} className="w-full flex justify-center">
              <li className="bg-white shadow-md rounded-xl p-4 m-3 w-96 flex justify-between items-center">
                
                <span className="text-lg font-semibold">{task}</span>

                <div className="flex gap-2">
                  <button
                    onClick={() => toggleFunction(idx)}
                    className={`px-4 py-1 rounded-lg font-medium transition duration-200
                    ${done.includes(idx)
                      ? "bg-green-500 text-white hover:bg-green-600"
                     : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                           }`}>
                                  
                      {done.includes(idx) ? "Completed ✔" : "Mark Done"}
                  </button>
                  <button onClick={() => removeTask(idx)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded">
                    Delete Task
                  </button>
                </div>

              </li>
            </ul>
          );
        })}
      </div>
    </>
  );
};

export default App;