const request = require('supertest');
const app = require('./app');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const User = require('./user');
let mongoServer;

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
})

afterAll(async () => {
    await mongoServer.stop();
    await mongoose.connection.close();
})

afterEach(async () => {
    await mongoose.connection.db.dropDatabase();
})



//Tests Unitarios

describe('Test de la ruta GET /api/hello', () => {
    it('Deberia responder con un mensaje', async () => {
        const response = await request(app).get('/api/hello');
        expect(response.text).toBe('Hello World');
    })
})

describe('Test de la ruta POST /api/echo', () => {
    it('Deberia responder con el mensaje enviado', async () => {
        const response = await request(app).post('/api/echo').send({ mensaje: 'Hola' });
        expect(response.body.mensaje).toBe('Hola');
    })
})

//Tests de Integracion con MongoDB

describe('Test ruta /POST /api/users', () => {
    it('debe crear un nuevo usuario', async () => {
        const newUser = {
            name: 'Patricio',
            email: 'patricio@gmail.com'
        }
        const response = await request(app).post('/api/users').send(newUser);
        expect(response.status).toBe(201);
        expect(response.body.name).toBe(newUser.name);
        expect(response.body.email).toBe(newUser.email);
    })
})

describe('Test ruta /GET /api/users', () => {
    it('debe de devolver los usuarios existentes', async () => {
        const response = await request(app).get('/api/users');
        expect(response.status).toBe(200);
        expect(response.body.length).toBe(1);
    });
});

//Test Funcionales

describe(' API test Funcional', () => {
    it('debe crear un nuevo usuario y listarlo', async () => {
        const userData = {
            id: 1,
            name: 'Rufino',
            email: 'rufino@gmail.com'
        }
        const response = await request(app).post('/api/users').send(userData);
        expect(response.status).toBe(201);
        const fetchResponse = await request(app).get('/api/users');
        expect(fetchResponse.status).toBe(200);
        expect(fetchResponse.body.length).toBe(2);
        expect(fetchResponse.body[1].name).toBe(userData.name);
        expect(fetchResponse.body[1].email).toBe(userData.email);
    })
})

//TDD (Test Driven Development)

describe('TDD para un endpoint de greeting', () => {
    it('deberia devolver un mensaje de bienvenida', async () => {
        const response = await request(app).get('/api/greeting');
        expect(response.status).toBe(200);
        expect(response.text).toBe('Good Morning, have a nice day!');
    })
})