Feature: Login — Swag Labs

  Scenario: Login válido
    Given el usuario está en la página de login
    When ingresa usuario "standard_user" y contraseña "secret_sauce"
    Then debe ver el catálogo de productos

  Scenario: Login inválido
    Given el usuario está en la página de login
    When ingresa usuario "wrong_user" y contraseña "wrong_pass"
    Then debe ver un mensaje de error

  Scenario: Usuario bloqueado
    Given el usuario está en la página de login
    When ingresa usuario "locked_out_user" y contraseña "secret_sauce"
    Then debe ver un mensaje de error
