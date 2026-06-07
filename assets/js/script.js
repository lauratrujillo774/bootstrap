//hasta que la pagina cargue
$(document).ready(function () {
    //ocultar el spinner
    setTimeout(function(){
        $('#loadingSpinner').fadeOut();
    } , 1500)

    //eventopara botón de reserva
    $('#btnReserva, #btnReservaMobile').click(function (e) { 
        $('#reservaModal').modal('show')
    });

    //evento servicios
    $('#btnServicios').click(function(){
        $('html, body').animate({
            scrollTop: $('#servicios').offset().top-70
        },800)
    })

    //evento contacto
    $('#btnContacto').click(function(){
        $('html,body').animate({
            scrollTop: $('#contacto').offset().top - 70
        }, 800)
    })

    //ventana servicios
    $('.servicio-btn').click(function(){
        let servicio = $(this).data('servicio');
        let titulo = '';
        let contenido = '';

        switch(servicio){
            case 'vacunacion':
                titulo='Vacunación';
                contenido = '<p>Nuestro Servicio de vacunación incluye:</p>'+
                '<ul>'+
                '<li>Programas completos de vacunación</li>'+
                '<li>Vacunas obligatorias y opcionales</li>'+
                '</ul>'+
                '<p>Precio desde: 40.000</p>';
            break;
            case 'cirugia':
                titulo='Cirugia';
                contenido='<p>Servicio de cirugia inluye<p>'+
                '<ul>'+
                '<li>Cirugias programadas </li>'+
                '</ul>'+
                '<p>El precio varia según intervención</p>'
        break;
        case'odontologia':
               titulo= 'Odontologia';
               contenido='<p>Nuestro servicio de odontologia incluye'+
               '<ul>'+
               '<li> limpieza dental profesional</li>'+
               '</ul>'+
               '<p>Precio desde: 100.000</p>'
            break;
        case 'peluqueria':
            titulo='Peluqueria'
            contenido='<p> Nuestro servicio de peluqueria</p>'+
            '<ul>'+
            '<li>Baño con productos profesionales</li>'+
            '</ul>'+
            '<p>Precios desde: 50.000</p>'
        break;

        }

        $('#servicioModalLabel').text(titulo);
        $('#servicioModalBody').html(contenido);
        $('#servicioModal').modal('show')
    })

    //Evento confirmar reserva
    $('#btnConfirmarReservar').click(function(){
        //validar formulario
        if ( $('#nombreReserva').val() === '' ||
             $('#emailReserva').val() === '' ||
             $('#telefonoReserva').val() === '' ||
             $('#mascotaReserva').val() === '' ||
             $('#servicioReserva').val() === '' ||
             $('#fechaReserva').val() === ''){
                //mostrar alerta de error
                let alerta = '<div class="alert alert-danger alert-dismissible fade show mb-3 " role="alert">'+
                '<strong>Error:</strong>Por favor complete todos los campos'+
                '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="close"></button>'+
                '</div>'
             }

             //Simular envio de reserva
             $(this).html('<pan class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Procesando .....')
             $(this.prop('disabled',true));

             setTimeout(function(){
                $('#btnConfirmarReserva').html('<i class="fas fa-check me-1"></i> Reserva confirmada')

                let mensaje = '<div class="alert alert-success mt-3">'+
                              '<h5><i class=" fas fa-check-circle me-2"></i> Reserva confirmada</h5>'+
                              '<p>Hemos recibido tu solicitud de reserva para el servicio de <strong>'+ $('#servicioReserva option:selected').text()+
                              '</strong> el dia <trong>'+$('#fechaReserva').val()+
                              '</strong>.</p>'+
                              '<p>Nos pondremos en contacto</p>'+
                              '</div>';
                //cerrar formulario y mostrar mensaje
                $('#reservaForm').hide();
                $('.modal-body').append(mensaje);


                //cerrar modal
                setTimeout(function(){
                    $('#reservaForm').show()
                    $('#reservaForm')[0].reset();
                    $('#btnConfirmarReserva').html('Confirmar Reserva')
                    $('#btnConfirmarReserva').prop('disabled',false)
                    $('.alert').remove()
                }, 500)
             }, 3000)
    }, 2000)
});
