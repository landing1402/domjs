// // Ajuster la quantité avec boutons « + » et « - »
// document.querySelectorAll('.btn-plus').forEach(btn => {
//   btn.addEventListener('click', () => {
//     var quantityElem = btn.closest('.item').querySelector('.quantity');
//     var quantity = parseInt(quantityElem.textContent);
//    quantityElem.textContent = quantity + 1;
//    updateItemTotalPrice(btn.closest('.item'));
//     updateCartTotalPrice();
//   });
//  });

// document.querySelectorAll('.btn-minus').forEach(btn => {
//   btn.addEventListener('click', () => {
//      var quantityElem = btn.closest('.item').querySelector('.quantity');
//    var quantity = parseInt(quantityElem.textContent);
//     if(quantity > 1) {
//        quantityElem.textContent = quantity - 1;
//       updateItemTotalPrice(btn.closest('.item'));     updateCartTotalPrice();
//     }
//   });
// });

// function updateItemTotalPrice(itemElement) {
//    var pricePerUnit = parseFloat(itemElement.querySelector('.price-unit').textContent);
//      var quantity = parseInt(itemElement.querySelector('.quantity').textContent);
//   var totalElement = itemElement.querySelector('.price-total');
//   totalElement.textContent = (pricePerUnit * quantity).toFixed(2);
// }

//  // Supprimer un article du panier
//  document.querySelectorAll('.btn-remove').forEach(btn => {
//    btn.addEventListener('click', () => {
//      var itemElement = btn.closest('.item');  
//      itemElement.remove( updateCartTotalPrice());
//    });
//  });
//  // Aimer un article (bouton cœur cliquable)
//  document.querySelectorAll('.like-btn').forEach(btn => {
//    btn.addEventListener('click', () => {
//      btn.classList.toggle('liked');
//    });
//  });

//  // Calculer et afficher le prix total du panier
//  function updateCartTotalPrice() {
//   var total = 0;
//   document.querySelectorAll('.item').forEach(item => {
//     var price = parseFloat(item.querySelector('.price-total').textContent);
//     total += price;
//     document.querySelector('#cartTotal').textContent = total.toFixed(2);
// });

//  };


 let quantity = 1;
const quantityValue = document.getElementById('quantityValue');

document.getElementById('plusButton').addEventListener('click', function() {
    quantity++;
    updateDisplay();
});

document.getElementById('minusButton').addEventListener('click', function() {
    if (quantity > 1) {
        quantity--;
        updateDisplay();
        }
});

document.getElementById('deleteButton').addEventListener('click',
    function(){
        const card = document.getElementById('card');
        card.remove();
    });

    function updateDisplay( ){
        quantityValue.textContent = quantity;
    }

// Supprimer un article du panier
  document.querySelectorAll('.btn-delet').forEach(btn => {
   btn.addEventListener('click', () => {
   var itemElement = btn.closest('.item');  
    itemElement.delet( updateCartTotalPrice());
  });  });
