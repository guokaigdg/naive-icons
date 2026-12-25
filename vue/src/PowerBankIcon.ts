import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const PowerBankIcon = defineComponent({
  name: 'PowerBankIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-15 24 24)' }, [
          h('rect', { x: '13', y: '7', width: '22', height: '35', rx: '5', fill: '#264653' }),
          h('path', { d: 'M26 15L18 25H23L21 32L31 21H25Z', fill: '#E9C46A', stroke: 'none' }),
          h('circle', { cx: '19', cy: '37', r: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('circle', { cx: '24', cy: '37', r: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('circle', { cx: '29', cy: '37', r: '2', fill: '#FAEDCD', stroke: 'none' }),
        ]),
      );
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

export default PowerBankIcon;
