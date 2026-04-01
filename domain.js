export class Producto {

   
    nombre;
    precio;
    cantidad;
    categoria;
    descuentos;
  
    constructor(nombre, precio, cantidad, categoria) {
      if (categoria === undefined) {
        throw new Error("La categoria debe estar definida");
      }
      this.nombre = nombre;
      this.precio = precio;
      this.cantidad = cantidad;
      this.categoria = categoria;
      this.descuentos = [];
    }
  
    precioFinal() {
      const precioBaseTotal = this.precio * this.cantidad;
  
      const precioFinal = this.descuentos.reduce((precioAnterior, descuento) => {
        return precioAnterior - descuento.valorDescontado(this);
      }, precioBaseTotal);
  
      /*
      let precioFinal = precioBaseTotal;
  
      for (let i = 0; i < this.descuentos.length; i++) {
        precioFinal = precioFinal - this.descuentos[i].valorDescontado(this);
      }
      */
      return Math.max(0, precioFinal);
    }
  
    agregarDecuento(nuevoDescuento) {
      this.descuentos.push(nuevoDescuento);
    }
  }
  
  //Todas las clases relacionadas al descuento entienden el mensaje valorDescontado(producto) permitiéndonos aplicar Polimorfismo
  
  export class DescuentoFijo {
    constructor(valor) {
      this.valor = valor;
    }
  
    valorDescontado(_producto) {
      return this.valor;
    }
  }
  
  export class DescuentoPorcentual {
    constructor(porcentaje) {
      this.porcentaje = porcentaje; 
    }
  
    valorDescontado(producto) {
      return producto.cantidad * producto.precio * (this.porcentaje / 100);
    }
  }