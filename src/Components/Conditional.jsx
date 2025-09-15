function Conditional(props){
    console.log(props);
    
    return(
        <>
            {
                props.isLoggedin ?
                (
                    <>
                        <div>Welcome back!</div>
                    </>
                ):(
                    <div>Please Login</div>
                )
            }
        </>
    )
}

export default Conditional;