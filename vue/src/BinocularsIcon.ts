import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const BinocularsIcon = defineComponent({
  name: 'BinocularsIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 32L13 13Q15 8 22 11L26 11Q34 9 35 13L41 32Z', fill: '#264653' }));
      children.push(h('circle', { cx: '15', cy: '31', r: '9', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '33', cy: '31', r: '9', fill: '#2A9D8F' }));
      children.push(h('circle', { cx: '13', cy: '29', r: '3', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '31', cy: '29', r: '3', fill: '#FAEDCD', stroke: 'none' }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default BinocularsIcon;
