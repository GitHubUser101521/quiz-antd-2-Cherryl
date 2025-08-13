const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f0f2f5',
    },

    phone: {
        width: 375,
        height: "95%",
        borderRadius: '40px',
        boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)',
        overflow: 'hidden',
        padding: '.25rem',
        border: "solid 6px black"
    },

    phoneCamera: {
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '120px',
        height: '20px',
        backgroundColor: 'black',
        borderRadius: '0 0 15px 15px',
        zIndex: 1,
    },

    header: { 
        marginBottom: '2rem', 
        display: 'flex', 
        justifyContent: 'space-around' 
    }
}

export default styles