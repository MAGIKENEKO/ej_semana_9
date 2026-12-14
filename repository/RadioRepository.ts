import { Emisoras } from "../model/Types";
import axios from 'axios';

type EmisoraApi = {
  stationuuid: string;
  name: string;
  url_resolved: string;
  favicon: string;
  tags: string;
  country: string;
  countrycode: string;
  language: string;
};

const IMAGEN_POR_DEFECTO =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/480px-No_image_available.svg.png';

export async function consultarEmisoras(
  nombre: string,
  offset: number,
  limit: number
): Promise<Emisoras> {
    const respuesta = await axios.get<EmisoraApi[]>(
    `http://162.55.180.156/json/stations/byname/${encodeURIComponent(nombre)}`,
    {
      params: { offset, limit },
      headers: { 'User-Agent': 'RadiosMundo/1.0' },
    }
  );

  return respuesta.data.map((e) => ({
    id : e.stationuuid,
    nombre : e.name,
    icono : e.favicon ? e.favicon : IMAGEN_POR_DEFECTO,
    tags: e.tags.split(',').filter((t) => t !== '').slice(0,8),
    pais : e.country,
    codigoPais : e.countrycode,
    idioma : e.language,
    url : e.url_resolved
  }))

}