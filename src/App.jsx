import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userdata, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const Data = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`
    );
    setUserData(response.data);
  };

  let prientUserData = "Loading";

  useEffect(() => {
    Data();
  }, [index]);

  if (userdata.length > 0) {
    prientUserData = userdata.map((data, indx) => {
      return (
        <div key={indx}>
          <a href={data.url} target="_balnk">
            <div>
              <img
                className=" w-60 h-48 overflow-hidden rounded-sm"
                src={data.download_url}
                alt=""
              />
            </div>
            <h1 className="text-2xl font-bold text-center ">{data.author}</h1>
          </a>
        </div>
      );
    });
  }

  return (
    <div className=" h-screen overflow-auto bg-black text-white">
      <div className=" flex  flex-wrap gap-6">{prientUserData}</div>

      <div class="flex gap-3  justify-center items-center">
        <button
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
            }
          }}
          className=" bg-yellow-300  text-black  hover:scale-95 font-bold mt-6 rounded-sm px-7 py-3.5"
        >
          prev
        </button>

        <button className=" bg-white  text-black hover:scale-95 font-bold mt-6 rounded-sm px-7 py-3.5">
          Page{index}
        </button>
        <button
          onClick={() => setIndex(index + 1)}
          className=" bg-yellow-300  text-black hover:scale-95 font-bold mt-6 rounded-sm px-7 py-3.5"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
