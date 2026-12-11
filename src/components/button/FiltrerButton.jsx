import Button from 'react-bootstrap/Button'

function FiltrerButton({ onClick }) {
    return (
        <Button 
            variant="success"
            onClick={onClick}
        >
            Filtrer
        </Button>
    )
}

export default FiltrerButton