
def criar_usuario_e_obter_token(client, username, email):

    client.post(
        "/usuarios/",
        json={
            "username": username,
            "email": email,
            "password": "12345678"
        }
    )

    response = client.post(
        "/auth/login",
        json={
            "email": email,
            "password": "12345678"
        }
    )

    return response.json()["access_token"]


def test_criar_notebook_sem_token(client):

    response = client.post(
        "/notebooks/",
        json={"titulo": "Meu notebook"}
    )

    assert response.status_code == 401


def test_criar_notebook_autenticado(client):

    token = criar_usuario_e_obter_token(
        client, "braian", "braian@email.com"
    )

    response = client.post(
        "/notebooks/",
        json={"titulo": "Meu notebook"},
        headers={"Authorization": f"Bearer {token}"}
    )

    assert response.status_code == 201
    assert response.json()["titulo"] == "Meu notebook"


def test_usuario_nao_acessa_notebook_de_outro(client):

    token_a = criar_usuario_e_obter_token(
        client, "usuario_a", "a@email.com"
    )

    token_b = criar_usuario_e_obter_token(
        client, "usuario_b", "b@email.com"
    )

    notebook = client.post(
        "/notebooks/",
        json={"titulo": "Notebook privado"},
        headers={"Authorization": f"Bearer {token_a}"}
    )

    notebook_id = notebook.json()["id"]

    response = client.get(
        f"/notebooks/{notebook_id}",
        headers={"Authorization": f"Bearer {token_b}"}
    )

    assert response.status_code == 404
