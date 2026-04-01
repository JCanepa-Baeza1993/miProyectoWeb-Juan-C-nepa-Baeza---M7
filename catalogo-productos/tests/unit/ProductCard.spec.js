import { shallowMount } from '@vue/test-utils'
import ProductCard from '../../src/components/ProductCard.vue'

describe('ProductCard.vue', () => {

  it('renderiza correctamente la información del producto', () => {

    const product = {
      id: 1,
      title: 'Producto Test',
      price: 100,
      image: 'test.jpg'
    }

    const wrapper = shallowMount(ProductCard, {
      props: {
        product
      }
    })

    expect(wrapper.text()).toContain('Producto Test')
    expect(wrapper.text()).toContain('100')

  })

})