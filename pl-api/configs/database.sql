DROP DATABASE IF EXISTS DBPaloBlanco;
CREATE DATABASE DBPaloBlanco;

USE DBPaloBlanco;

CREATE TABLE Inversionistas(
	id_Inver int auto_increment not null,
		nombre varchar(30) not null,
			apellido varchar(30) not null,
				inversion double not null,
	primary key PK_id_Inver(id_Inver)
);

/* ---------- PROCEDIMIENTOS ALMACENADOS DE Inversionistas ----------*/

DELIMITER //
	CREATE PROCEDURE sp_AgregarInversionista(in nombre varchar(30), in apellido varchar(30), in inversion double)
		BEGIN
			INSERT INTO Inversionistas(nombre, apellido, inversion) VALUES(nombre, apellido, inversion);
        END//
DELIMITER ;

CALL sp_AgregarInversionista("Juan", "Uno", 10000.0);
CALL sp_AgregarInversionista("Juan", "Dos", 15000.0);
CALL sp_AgregarInversionista("Juan", "Tres", 25000.0);

DELIMITER //
	CREATE PROCEDURE sp_ListarInversionistas()
		BEGIN
			SELECT
				I.id_Inver,
                I.nombre,
                I.apellido,
                I.inversion
            FROM Inversionistas I;
        END//
DELIMITER ;

CALL sp_ListarInversionistas();

DELIMITER //
	CREATE PROCEDURE sp_inversionistas_mayor()
		BEGIN
			SELECT
				I.id_Inver,
                I.nombre,
                I.apellido,
                I.inversion
            FROM Inversionistas I WHERE I.inversion > 15000; 
        END//
DELIMITER ;

CALL sp_inversionistas_mayor();


DELIMITER //
	CREATE FUNCTION fn_estado_inversionista(id INT) 
		RETURNS VARCHAR(10)
		DETERMINISTIC
	BEGIN
		DECLARE estado VARCHAR(10);
		
		IF (id % 2 = 0) THEN
			SET estado = 'activo';
		ELSE
			SET estado = 'inactivo';
		END IF;
		
		RETURN estado;
	END //

DELIMITER ;

DELIMITER //
	CREATE PROCEDURE sp_EliminarInversionista(in id_In int) 
		BEGIN
			DELETE FROM Inversionistas I WHERE I.id_Inver = id_In;
        END//
DELIMITER ;

DELIMITER //
	CREATE PROCEDURE sp_BuscarInversionista(in id_In int)
		BEGIN
			SELECT
				I.id_Inver,
                I.nombre,
                I.apellido,
                I.inversion
            FROM Inversionistas I WHERE I.id_Inver = id_in;
        END//
DELIMITER ;

DELIMITER //
	CREATE PROCEDURE sp_EditarInversionista(in nomb varchar(30), in apell varchar(30), in inver double, in id_In int)
		BEGIN
			UPDATE Inversionistas I 
				SET I.nombre = nomb, I.apellido = apell, I.inversion = inver
			WHERE I.id_Inver = id_In;
        END//
DELIMITER ;



