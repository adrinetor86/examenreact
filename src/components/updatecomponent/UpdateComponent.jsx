import React, {Component} from 'react';
import Global from "../../Global";
import axios from "axios";
import {Navigate} from "react-router-dom";

class UpdateComponent extends Component {

    url=Global.url

    state={
        series:[],
        personajes:[],
        serie:null,
        personaje:null,
        status:false
    }

    selectSerie = React.createRef();
    selectPersonaje = React.createRef();

    updateSerie=(event)=>{
        event.preventDefault();
        let idSerie=this.state.serie.idSerie;
        let idPersonaje=this.state.personaje.idPersonaje;

        let request="api/Personajes/"+idPersonaje+"/"+idSerie

        console.log("request",request);

        axios.put(this.url+request).then((response)=>{
            console.log("Modificado")
            this.setState({
                status:true
            })
        })
    }


    cargarDatos=()=>{
        let requestSerie="api/Series"
        let requestPersonaje="api/Personajes"

        axios.get(this.url + requestSerie).then((response)=>{


            this.setState({
                series:response.data,
                serie:response.data[0]
            })
        })
        axios.get(this.url + requestPersonaje).then((response)=>{
            this.setState({
                personajes:response.data,
                personaje:response.data[0]
            })
        })

    }

    mostrarPortadaSerie=(id)=>{

        console.log("Portada"+id)
        let request="api/Series/"+id

        axios.get(this.url + request).then((response)=>{
            this.setState({
                serie:response.data,
            })
        })
    }
    mostrarPortadaPersonaje=(id)=>{

        console.log("Portada"+id)
        let request="api/Personajes/"+id

        axios.get(this.url + request).then((response)=>{
            this.setState({
                personaje:response.data,
            })
        })
    }
    componentDidMount() {
        this.cargarDatos()
    }

    render() {
        return (
            <div className="container my-5">
                {
                    this.state.status ===true &&
                    <Navigate to={"/personajes/"+this.state.serie.idSerie}/>
                }
                <div className="card bg-dark border-primary shadow">
                    <div className="card-body p-4">
                        <h3 className="card-title text-primary mb-4">Modificar Personaje</h3>
                        <form>

                            <div className="mb-3">
                                <label htmlFor="numero" className="form-label text-light">Serie</label>
                                <select onChange={()=>{this.mostrarPortadaSerie(parseInt(this.selectSerie.current.value))}}
                                    ref={this.selectSerie}
                                    id="numero"
                                    className="form-control bg-black text-light border-primary">
                                    {
                                        this.state.series.map((serie, index) => {
                                            return (
                                                <option key={index} value={serie.idSerie}>
                                                    {serie.nombre}
                                                </option>)
                                        })
                                    }
                                </select>

                                <div className="mb-3">
                                    <label htmlFor="numero" className="form-label text-light">Personaje</label>
                                    <select onChange={()=>{this.mostrarPortadaPersonaje(parseInt(this.selectPersonaje.current.value))}}
                                        ref={this.selectPersonaje}
                                        id="numero"
                                        className="form-control bg-black text-light border-primary">
                                        {
                                            this.state.personajes.map((personaje, index) => {
                                                return (
                                                    <option key={index} value={personaje.idPersonaje}>
                                                        {personaje.nombre}
                                                    </option>)
                                            })
                                        }
                                    </select>
                                </div>
                            </div>

                            <div>
                                {
                                    this.state.serie &&
                                    <img src={this.state.serie.imagen} alt="a" className="w-25 h-25" />
                                }
                                {
                                    this.state.personaje &&
                                    <img src={this.state.personaje.imagen} alt="a" className="w-25 h-25" />
                                }
                            </div>

                            <div className="d-grid gap-2">
                                <button onClick={this.updateSerie} className="btn btn-primary">Editar</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        );
    }
}

export default UpdateComponent;