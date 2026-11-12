function Message({error}) {
    return (
        <>
            {error && <p>Error: {error}</p>}
        </>
    );
}

export default Message;