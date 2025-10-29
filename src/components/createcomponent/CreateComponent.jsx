import React, {Component} from 'react';
import axios from "axios";
import {Navigate} from "react-router-dom";
import Global from "../../Global";

class CreateComponent extends Component {

    url=Global.url
    selectSerie = React.createRef();
    cajaNombre = React.createRef()
    cajaImagen = React.createRef()


    state = {
        status: false,
        series:[],
        serieId:0
    }
    //CAMBIAR NOMBRES

    crearPersonaje = (event) => {
        event.preventDefault();

        var serie = parseInt(this.selectSerie.current.value);
        var nombre = this.cajaNombre.current.value;
        var imagen = this.cajaImagen.current.value;

        console.log("Datos la Serie:" + serie);

        var objetoSerie = {
            idPersonaje: 0,
            nombre: nombre,
            imagen: imagen,
            idSerie: serie
        }


        let request = "api/Personajes"

        axios.post(this.url + request, objetoSerie).then((response) => {
            console.log("Se ha creado el registro")
             this.setState({
                 status: true,
             serieId:serie,});

        })
    }

    cargarSeries = () => {

        let request="api/series"


        axios.get(this.url + request).then((response) => {
            console.log(response.data);
            this.setState({series: response.data});
        })
    }

    componentDidMount() {
        this.cargarSeries();
    }

    render() {

        return (
            <div className="container my-5">
                {
                    this.state.status === true &&
                    <Navigate to={"/personajes/"+this.state.serieId}/>
                }
                <div className="card bg-dark border-primary shadow">
                    <div className="card-body p-4">
                        <h3 className="card-title text-primary mb-4">Crear Personaje</h3>
                        <form>

                            <div className="mb-3">
                                <label htmlFor="nombre" className="form-label text-light">Nombre</label>
                                <input type="text"
                                       ref={this.cajaNombre}
                                       id="nombre"
                                       className="form-control bg-black text-light border-primary"/>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="imagen" className="form-label text-light">Imagen</label>
                                <input type="text"
                                       ref={this.cajaImagen}
                                       id="imagen"
                                       className="form-control bg-black text-light border-primary"/>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="numero" className="form-label text-light">Serie</label>
                                <select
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
                            </div>

                            <div className="d-grid gap-2">
                                <button onClick={this.crearPersonaje} className="btn btn-primary">Crear Personaje</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        );
    }
}

export default CreateComponent;