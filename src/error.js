import React from 'react'

export default function error() {

    it('should display an error if returned', async () => {
        utils.findPermissionWithAccessToView.mockReturnValue('');
        fetch.mockResponseOnce(JSON.stringify({error: 'some error'}), {status: '400'});
        const wrapper = mount(<ViewDetail {...props} />);
        const errorDiv = wrapper.find('div').filterWhere(div => div.props().id === 'error-div')
        expect(errorDiv.text()).toContain('some error')
    })

    it('should display an error if returned', async () => {
        const wrapper = render(<ViewDetail {...props} />);
        await waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
        wrapper.update();
        const navLink = wrapper.find('NavLink').filterWhere(navLink => navLink.props().eventKey === 'datasets-some-view');
        navLink.simulate('click')
        const tabPane = wrapper.find('TabPane').filterWhere(navLink => navLink.props().eventKey === 'datasets-some-view');
        expect(tabPane.text()).toContain('some error')
    })
   
  return (
    <>
        {
            error && 
            <div id = 'error-dv'>{error}</div>
        }
        {
            !error && <div>
                
            </div>
        }
    </>
  )
}
