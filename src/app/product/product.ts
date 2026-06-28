import { Component } from '@angular/core';
import { Card } from '../card/card';


@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  data: any[] = [
    {
      id: 1,
      title: 'Chocolate Truffle Cake',
      description: 'A rich and decadent chocolate cake layered with smooth chocolate ganache and topped with chocolate shavings.',
      image: 'https://recipeitall.com/wp-content/uploads/2025/05/chocolate-truffle-cake.webp',
      price: 7.89
    },
    {
      id: 2,
      title: 'Raspberry Cheesecake',
      description: 'A rich and decadent chocolate cake layered with smooth chocolate ganache and topped with chocolate shavings.',
      image: 'https://img.freepik.com/premium-photo/close-up-delicious-slice-raspberry-cheesecake-plate_684882-2022.jpg',
      price: 8.90
    },
    {
      id: 3,
      title: 'Chocolate Cake',
      description: 'A rich and decadent chocolate cake layered with smooth chocolate ganache and topped with chocolate shavings.',
      image: 'https://thumbs.dreamstime.com/b/delicious-slice-rich-chocolate-cake-white-plate-layered-creamy-frosting-sits-showcasing-tempting-indulgent-365408652.jpg',
      price: 4.36
    },
    {
      id: 4,
      title: 'tresleches cake',
      description: 'A delicious tresleches cake with layers of sponge cake soaked in syrup and topped with whipped cream.',
      image: 'https://bakewithzoha.com/wp-content/uploads/2024/05/berry-chantilly-cake-featured.jpg',
      price: 6.90
    }
  ];
}
