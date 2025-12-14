// import PropTypes from 'prop-types';

function Helloworldcomponent(props) {
    return <h1>{props.title}</h1>;
}

// Helloworldcomponent.propTypes = {
//     title: PropTypes.string.isRequired
// };

Helloworldcomponent.defaultProps = {
    title: 'Hello World!'
};

export default Helloworldcomponent;
