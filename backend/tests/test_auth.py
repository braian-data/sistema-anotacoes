def criar_usuario(client):
    return client.post(
        "/usuarios/",
        json={
            "username": "braian",
            "email": "braian@email.com",
            "password": "12345678"
        }
    )


def test_login_sucesso(client):

    criar_usuario(client)

    response = client.post(
        "/auth/login",
        json={
            "email": "braian@email.com",
            "password": "12345678"
        }
    )

    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.json()["token_type"] == "bearer"


def test_login_senha_incorreta(client):

    criar_usuario(client)

    response = client.post(
        "/auth/login",
        json={
            "email": "braian@email.com",
            "password": "senhaerrada"
        }
    )

    assert response.status_code == 401


def test_login_email_inexistente(client):

    response = client.post(
        "/auth/login",
        json={
            "email": "inexistente@email.com",
            "password": "12345678"
        }
    )

    assert response.status_code == 401
