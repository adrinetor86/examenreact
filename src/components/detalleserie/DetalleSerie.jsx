import React, {Component} from 'react';
import Global from "../../Global";
import axios from "axios";
import {NavLink} from "react-router-dom";

class DetalleSerie extends Component {
    url=Global.url
    state={
        serie:[]
    }

    cargarDatos=()=>{
        let request ="/api/Series/"+this.props.idserie;

        axios.get(this.url+request).then((response)=>{
            console.log("La serie"+response.data);
            this.setState({serie:response.data});
        })
    }

    componentDidMount() {
        this.cargarDatos();
    }

    componentDidUpdate(oldProps) {
        if(oldProps.idserie !== this.props.idserie){
            this.cargarDatos();
        }
    }

    render() {
        return (
            <div>
                <img src={this.state.serie.imagen} alt="a" className="w-25 h-25"/>
                <h2>{this.state.serie.nombre}</h2>
                <p>IMDB: {this.state.serie.puntuacion}</p>

                <button className="bg-primary">
                <NavLink to={"/personajes/"+this.state.serie.idSerie} className="text-decoration-none text-white">
                    PERSONAJES
                </NavLink>
                </button>
            </div>
        );
    }
}

export default DetalleSerie;