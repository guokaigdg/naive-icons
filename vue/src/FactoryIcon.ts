import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const FactoryIcon = defineComponent({
  name: 'FactoryIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M9 32L10 6H17L18 32Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M22 30L23 11H29L30 30Z', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M6 41V27L23 19V27L41 19V41Z', fill: '#264653' }));
      children.push(h('path', { d: 'M11 31H15V36H11ZM19 31H23V36H19ZM28 30H36V39H28Z', fill: '#FAEDCD', stroke: 'none' }));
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

export default FactoryIcon;
