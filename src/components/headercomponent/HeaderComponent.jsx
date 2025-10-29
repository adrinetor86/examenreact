import React, {Component} from 'react';
import {NavLink} from "react-router-dom";
import axios from "axios";
import Global from "../../Global";

class HeaderComponent extends Component {

    url=Global.url
    state={
        series:[]
    }

    cargarSeries=()=>{
        let request="api/Series"
        axios.get(this.url + request).then((response) => {

            console.log(response.data);
            this.setState({
                series:response.data
            })
        });
    }
    componentDidMount(){
        this.cargarSeries();
    }
    render() {

        return (
            <div>
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                    <div className="container-fluid">

                        <NavLink className="navbar-brand" to={"/"}>Navbar</NavLink>

                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                                data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown"
                                aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarNavDropdown">
                            <ul className="navbar-nav">
                                <li className="nav-item">
                                    <NavLink className="nav-link active" aria-current="page" to={"/"}>Home</NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to={"/create"}>Nuevo Personaje</NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to={"/update"}>Modificar Personaje</NavLink>
                                </li>

                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle" href="#" role="button"
                                       data-bs-toggle="dropdown" aria-expanded="false">
                                        Series
                                    </a>
                                    <ul className="dropdown-menu">
                                        {

                                            this.state.series.map((serie, index) => {
                                                return (<li key={index}>
                                                    <NavLink to={"/serie/"+ serie.idSerie} className="text-decoration-none">
                                                    {serie.nombre}
                                                    </NavLink>
                                                </li>)
                                            })
                                        }
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
        );
    }
}

export default HeaderComponent;