import {useState} from "react";
import axios from "axios";

function App() {
    const [data, setData] = useState({
        id: "",
        token: "",
        numberMes: "",
        message: "",
        numberLink: "",
        url: "",
        resp: {},
    })

    const getSetting = (e) => {
        e.preventDefault()
        axios.get(`https://7107.api.greenapi.com/waInstance${data.id}/getSettings/${data.token}`).then(
            res => setData({...data, resp : res.data})
            ).catch(err =>  setData({...data, resp : err.message}))
    }
    const getState = (e) => {
        e.preventDefault()
        axios.get(`https://${data.id.slice(0, 4)}.api.greenapi.com/waInstance${data.id}/getStateInstance/${data.token}`
            ).then(res => setData({...data, resp : res.data})
            ).catch(err =>  setData({...data, resp : err.message}))
    }
    const sendMessage = (e) => {
        e.preventDefault()
        axios.post(`https://${data.id.slice(0, 4)}.api.greenapi.com/waInstance${data.id}/sendMessage/${data.token}`, {"message": `${data.message}` , "chatId": `${data.numberMes}@c.us`}
            ).then(res => setData({...data, resp : res.data})
            ).catch(err => setData({...data, resp : err.message}))
    }

    const sendFile = (e) => {
        e.preventDefault()
        const fileName = data.url.split('/').pop()
        axios.post(`https://${data.id.slice(0, 4)}.api.greenapi.com/waInstance${data.id}/sendFileByUrl/${data.token}`, {"urlFile": `${data.url}` , "chatId": `${data.numberLink}@c.us`, "fileName": `${fileName}`}
            ).then(res => setData({...data, resp : res.data})
            ).catch(err => setData({...data, resp : err.message}))
    }
    return (
    <div className={"flex flex-col md:grid md:grid-cols-3 w-full h-full py-10 md:py-5 md:px-20 px-5 gap-5"}>
        <div className={"flex flex-col p-5 border-b-1 md:border-b-0 md:border-r-1 border-gray-300 gap-10 overflow-scroll"}>
            <form className={"flex flex-col w-full gap-3"}>
                <input className={"bg-gray-300 rounded p-3 outline-none"}
                        value={data.id}
                        placeholder={"ID"}
                        onChange={(e) => {setData({...data, id: e.target.value})}}/>
                <input className={"bg-gray-300 rounded p-3 outline-none"}
                       value={data.token}
                       placeholder={"Token"}
                       onChange={(e) => {setData({...data, token: e.target.value})}}/>


                <button className={"bg-gray-300 w-full hover:bg-gray-400 rounded p-2 "} onClick={(e) => getSetting(e)}>getSettings</button>
                <button className={"bg-gray-300 w-full hover:bg-gray-400 rounded p-2 "} onClick={(e) => getState(e)}>getState</button>

                <input className={"bg-gray-300 rounded p-3 outline-none"}
                       type={"tel"}
                       onChange={(e) => {setData({...data, numberMes: e.target.value})}}
                       placeholder={"Phone"}/>
                <textarea className={"flex h-fit bg-gray-300 rounded p-3 outline-none"}
                          onChange={(e) => {setData({...data, message: e.target.value})}}

                          placeholder={"Text"}/>
                <button className={"bg-gray-300 w-full hover:bg-gray-400 rounded p-2 "} onClick={(e) => sendMessage(e)}>sendMessage</button>

                <input className={"bg-gray-300 rounded p-3 outline-none"}
                       type={"tel"}
                       onChange={(e) => {setData({...data, numberLink: e.target.value})}}
                       placeholder={"Phone"}/>
                <input className={"flex h-fit bg-gray-300 rounded p-3 outline-none"}
                       type={"url"}
                          onChange={(e) => {setData({...data, url: e.target.value})}}
                          placeholder={"Url"}/>
                <button className={"bg-gray-300 w-full hover:bg-gray-400 rounded p-2 "} onClick={(e) => sendFile(e)}>sendFileByUrl</button>
            </form>
        </div>

        <div className={"flex flex-col col-span-2 gap-10 h-full overflow-hidden"}>
            <h2 className={"text-[32px] text-white"}>Response :</h2>
            <div className={"h-full bg-gray-300 p-5 border-2 border-gray-500 rounded-[10px] overflow-scroll"}>
                <pre className={"mx-auto"}>{JSON.stringify(data.resp, null, " ")}</pre>
            </div>
        </div>
    </div>
  )
}

export default App
