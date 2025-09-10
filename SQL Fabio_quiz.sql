create database inevntario_tienda

use inevntario_tienda;

create table productos (
	Id int not null primary key,
    Nombre varchar(60) not null,
    Precio float not null
);

select version();