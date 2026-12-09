
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 10,
    duration: '30s',
};

export default function () {

    const respuesta = http.get('http://localhost:3000/api/health');

    check(respuesta, {
        'El servidor responde correctamente': (r) => r.status === 200,
    });

    sleep(1);
}
