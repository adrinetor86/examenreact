import React, {Component} from 'react';
import {BrowserRouter,Routes,Route,useParams} from "react-router-dom";
import HeaderComponent from "./components/headercomponent/HeaderComponent";
import HomeComponent from "./components/homecomponent/HomeComponent";
import DetalleSerie from "./components/detalleserie/DetalleSerie";
import PersonajesComponent from "./components/personajescomponent/PersonajesComponent";
import CreateComponent from "./components/createcomponent/CreateComponent";
import UpdateComponent from "./components/updatecomponent/UpdateComponent";


class Router extends Component {
    render() {
        function DetalleSerieElement(){
            let{idserie}=useParams();

            return <DetalleSerie idserie={idserie}/>;
        }
        function PersonajesSerieElement(){
            let{idserie}=useParams();

            return <PersonajesComponent idserie={idserie}/>;
        }
        return (
            <BrowserRouter>
                <HeaderComponent/>
                <Routes>
                    <Route path={"/"} element={<HomeComponent/>}/>
                    <Route path={"/serie/:idserie"} element={<DetalleSerieElement/>}/>
                    <Route path={"/personajes/:idserie"} element={<PersonajesSerieElement/>}/>
                    <Route path={"/create"} element={<CreateComponent/>}/>
                    <Route path={"/update"} element={<UpdateComponent/>}/>
                </Routes>
            </BrowserRouter>
        );
    }
}

export default Router;