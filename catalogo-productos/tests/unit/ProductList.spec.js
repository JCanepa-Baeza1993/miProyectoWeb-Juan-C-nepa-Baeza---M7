import { mount } from '@vue/test-utils'
import ProductList from '../../src/components/ProductList.vue'

describe('ProductList.vue', () => {

  it('muestra mensaje cuando no hay productos disponibles', async () => {

    const wrapper = mount(ProductList)

    // simulamos que no hay productos y que terminó de cargar
    await wrapper.setData({
      productos: [],
      loading: false,
      error: false
    })

    expect(wrapper.text()).toContain('No hay productos disponibles')

  })

})