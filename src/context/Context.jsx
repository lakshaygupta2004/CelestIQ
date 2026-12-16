import {createContext, useRef, useState} from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {

    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prevPrompts, setPrevPrompts] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");

    const currentRequest = useRef(0);

    const newChat = () => {
        currentRequest.current += 1;
        setLoading(false);
        setShowResult(false);
        setResultData("");
    }

    const onSent = async (prompt) => {
        const message = (prompt ?? input).trim();
        if (!message) return;
        const request = ++currentRequest.current;
        setResultData("");
        setLoading(true);
        setShowResult(true);
        setRecentPrompt(message);
        if (prompt === undefined) setPrevPrompts(prev => [...prev, message]);
        setInput("");

        try {
            const response = await runChat(message);
            if (request === currentRequest.current) setResultData(response);
        } catch (error) {
            if (request === currentRequest.current) setResultData(error.message || "Unable to generate a response.");
        } finally {
            if (request === currentRequest.current) setLoading(false);
        }
    }

    const contextValue = {
        prevPrompts,
        setPrevPrompts,
        onSent,
        recentPrompt,
        setRecentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput,
        newChat
    }
    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider;