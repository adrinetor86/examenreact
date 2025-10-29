import React, {Component} from 'react';
import axios from "axios";
import Global from "../../Global";
import {NavLink} from "react-router-dom";
class PersonajesComponent extends Component {

    url=Global.url
    state={
        personajes:null
    }

    cargarPersonajes=()=>{
        let request="api/Series/PersonajesSerie/"+this.props.idserie
        axios.get(this.url + request).then((response) => {

            console.log(response.data);
            this.setState({
                personajes:response.data
            })
        });
    }

    componentDidMount() {
        this.cargarPersonajes();
    }

    render() {
        return (
            <div>
                <h1>Personajes</h1>

                {
                    this.state.personajes &&
                    <div>
                        <button>
                            <NavLink to={"/serie/"+this.props.idserie}>Volver a Serie</NavLink>
                        </button>
                    <table className="table table-striped">

                        <thead>
                        <tr>
                            <th>Personaje</th>
                            <th>Imagen</th>
                        </tr>
                        </thead>
                        <tbody>
                        {
                            this.state.personajes.map((personaje,index) => {
                                return (<tr key={index}>
                                    <td>{personaje.nombre}</td>
                                    <td><img src={personaje.imagen} className="w-25 h-25" alt="a"/></td>
                                </tr>)
                            })
                        }
                        </tbody>
                    </table>
                    </div>
                }
            </div>
        );
    }
}

export default PersonajesComponent;